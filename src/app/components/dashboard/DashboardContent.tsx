interface DashboardContentProps {
    hello: string;
}

export function DashboardContent({ hello }: DashboardContentProps) {
    return (
        <div>
            <span>{hello}</span>
        </div>
    );
}
