import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'

import Notification from '../Notification'

import './index.css'

const AlertNotifications = () => (
  <div className="alerts-container">
    <h1 className="main-heading">Alert Notifications</h1>

    <Notification>
      <AiFillCheckCircle className="icon success-icon" />
      <div>
        <h1 className="heading success">Success</h1>
        <p className="description">
          You can access all the files in the folder
        </p>
      </div>
    </Notification>

    <Notification>
      <div className="notification-content">
        <RiErrorWarningFill className="icon error-icon" />
        <div>
          <h1 className="heading error">Error</h1>
          <p className="description">
            Sorry, you are not authorized to have access to delete the file
          </p>
        </div>
      </div>
    </Notification>

    <Notification>
      <div className="notification-content">
        <MdWarning className="icon warning-icon" />
        <div>
          <h1 className="heading warning">Warning</h1>
          <p className="description">
            Viewers of this file can see comments and suggestions
          </p>
        </div>
      </div>
    </Notification>

    <Notification>
      <div className="notification-content">
        <MdInfo className="icon info-icon" />
        <div>
          <h1 className="heading info">Info</h1>
          <p className="description">
            Anyone on the internet can view these files
          </p>
        </div>
      </div>
    </Notification>
  </div>
)

export default AlertNotifications
