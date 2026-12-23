import { TestBed } from '@angular/core/testing';
import {
  DiscordMessageRepository,
  PlanningTaskRepository,
  ProjectRepository,
} from '../../repositories/project.repositories';
import { SupabaseClientService } from './supabase-client.service';
import { provideSupabaseRepositories } from './supabase.repositories';

interface Response {
  data: unknown;
  error: Error | null;
}

const createQuery = (response: Response) => {
  const query: Record<string, jest.Mock> & PromiseLike<Response> = {
    then: (resolve: (value: Response) => unknown) => Promise.resolve(response).then(resolve),
  } as never;
  ['select', 'order', 'limit', 'single', 'update', 'eq', 'insert', 'delete'].forEach((method) => {
    query[method] = jest.fn(() => query);
  });
  return query;
};

const setup = (response: Response) => {
  const query = createQuery(response);
  const from = jest.fn(() => query);
  TestBed.configureTestingModule({
    providers: [
      provideSupabaseRepositories(),
      { provide: SupabaseClientService, useValue: { client: { from } } },
    ],
  });
  return { query, from };
};

describe('supabase repositories', () => {
  it('maps the current project', async () => {
    setup({ data: { id: '1', start_date: '2027-01-15' }, error: null });
    await expect(TestBed.inject(ProjectRepository).getCurrent()).resolves.toEqual({
      id: '1',
      startDate: '2027-01-15',
    });
  });

  it('lists items of a project in their saved order', async () => {
    const { query, from } = setup({ data: [{ id: 't', due_date: '2026-12-14' }], error: null });
    const tasks = await TestBed.inject(PlanningTaskRepository).list('1');
    expect(tasks).toEqual([{ id: 't', dueDate: '2026-12-14' }]);
    expect(from).toHaveBeenCalledWith('planning_tasks');
    expect(query['eq']).toHaveBeenCalledWith('project_id', '1');
    expect(query['order']).toHaveBeenCalledWith('sort_order', { ascending: true });
  });

  it('lists the newest messages first', async () => {
    const { query } = setup({ data: [], error: null });
    await TestBed.inject(DiscordMessageRepository).list('1');
    expect(query['order']).toHaveBeenCalledWith('sent_at', { ascending: false });
  });

  it('writes snake case columns', async () => {
    const { query } = setup({ data: { id: 't' }, error: null });
    const repository = TestBed.inject(PlanningTaskRepository);
    await repository.update('t', { isHighlighted: true });
    await repository.delete('t');
    expect(query['update']).toHaveBeenCalledWith({ is_highlighted: true });
    expect(query['eq']).toHaveBeenLastCalledWith('id', 't');
  });

  it('rejects when the database reports an error', async () => {
    setup({ data: null, error: new Error('denied') });
    await expect(TestBed.inject(ProjectRepository).getCurrent()).rejects.toThrow('denied');
    await expect(TestBed.inject(PlanningTaskRepository).delete('t')).rejects.toThrow('denied');
  });
});
