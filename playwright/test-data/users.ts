export const users = {
    batman: {username: 'Batman', password: 'Iamthenight1939', moon: 'Luna', planet: 'Earth'},
    superman: {username: 'Superman', password: 'Iamop1938', moon: 'Titan', planet: 'Mars'}
};

export const viewers = [
    {user: users.batman, otherUser: users.superman},
    {user: users.superman, otherUser: users.batman},
];
export type User = {username: string, password: string};