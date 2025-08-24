interface DashboardRootProps {
    hello: string;
}

export function DashboardRoot({ hello }: DashboardRootProps) {
    return (
        <div>
            <span>{hello}</span>
        </div>
    );
}
