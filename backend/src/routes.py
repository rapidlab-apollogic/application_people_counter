from flask import render_template, Blueprint
from flask_jwt_extended import jwt_required
from src.data_handlers import UserHandler, DataHandler
from src.utils import auth


bp = Blueprint('counter', __name__, static_folder='../dist/frontend', static_url_path='/', template_folder='../dist/frontend')

user_handler = UserHandler()
data_handler = DataHandler()

@bp.route('/')
def index():
    return render_template('index.html')


@bp.route('/api/public/user/login', methods=['GET', 'POST'])
def login():
    response, status = user_handler.login()
    return response, status


@bp.route('/api/public/user/logout', methods=['POST'])
def logout():
    response, status = user_handler.logout()
    return response, status


@bp.route('/api/public/user/update-password', methods=['POST'])
def update_password():
    response, status = user_handler.update_password()
    return response, status


@bp.route('/api/secured/user/change-password', methods=['POST'])
@jwt_required()
@auth
def change_password():
    response, status = user_handler.change_password()
    return response, status


@bp.route('/api/secured/general-info', methods=['GET'])
@jwt_required()
@auth
def general():
    response, status = data_handler.get_general_data()
    return response, status


@bp.route('/api/secured/limit', methods=['GET', 'POST'])
@jwt_required()
@auth
def set_limit():
    response, status = data_handler.set_limit()
    return response, status


@bp.route('/api/secured/archive', methods=['GET'])
@jwt_required()
@auth
def archive():
    response, status = data_handler.archive()
    return response, status


@bp.route('/api/secured/settings', methods=['GET', 'PATCH'])
@jwt_required()
@auth
def settings():
    response, status = data_handler.settings()
    return response, status


@bp.route('/api/secured/counter-reset', methods=['PATCH'])
@jwt_required()
@auth
def counter_reset():
    response, status = data_handler.counter_reset()
    return response, status


@bp.route('/api/secured/software-update', methods=['GET', 'PATCH'])
@jwt_required()
@auth
def software_update():
    response, status = data_handler.software_update()
    return response, status
