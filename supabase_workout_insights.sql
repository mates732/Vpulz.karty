-- SQL schema for workout insights
create table if not exists workout_insights (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null,
    workout_date date not null,
    duration_minutes int not null,
    calories int not null,
    muscle_groups text[],
    radar_data jsonb,
    created_at timestamp with time zone default timezone('utc', now())
);

-- Example RPC function to fetch insights for a user
create or replace function get_workout_insights(user_id uuid)
returns table (
    workout_date date,
    duration_minutes int,
    calories int,
    muscle_groups text[],
    radar_data jsonb
) as $$
begin
    return query
    select workout_date, duration_minutes, calories, muscle_groups, radar_data
    from workout_insights
    where workout_insights.user_id = get_workout_insights.user_id
    order by workout_date desc;
end;
$$ language plpgsql security definer;
