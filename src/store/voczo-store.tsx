import { observable, makeAutoObservable, action, makeObservable } from 'mobx';

export class VoczoStore {
  @observable isLoggedIn = false;

  constructor() {
    makeObservable(this);
  }

  @action
  setLoggedIn(loggedIn: boolean) {
    this.isLoggedIn = loggedIn;
  }
}

export default new VoczoStore();
