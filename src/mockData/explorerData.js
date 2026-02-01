// interface for this data will be as follows
// export interface typeA { name: string, isFolder: boolean, items: [typeA] };

/*
 key 		  ||	description 				                    ||	type
 ===============================================================================
 id 		  || 	unique Id 				                      ||	string
 name 		|| 	name of file/folder 			              ||	string
 isFolder ||	flag to differentiate b/w file/folder 	||	boolean
 items 		|| 	list of children file/folder 		        || 	array
*/
export const explorerData = {
  id: 1,
  name: "root",
  isFolder: true,
  items: [
    {
      id: 2,
      name: "src",
      isFolder: true,
      items: [
        { id: 21, name: "App.css", isFolder: false },
        { id: 22, name: "App.js", isFolder: false },
      ],
    },
    {
      id: 3,
      name: "package.json",
      isFolder: false,
    },
  ],
};
